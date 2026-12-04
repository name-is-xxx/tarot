import { getNoteList } from "@/api/notes";
import dateTrans from "@/utils/dataTrans";
import { getApiErrorMessage } from "@/utils/service";
import { Badge, Card, Image, Pagination, Text } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { ArrowUpRight } from "phosphor-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const PAGE_SIZE = 10;

const Blog = () => {
  const navigate = useNavigate();
  const [list, setList] = useState<API.article[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const handleDetail = (id: string) => {
    navigate(`/blog/${id}`);
  };

  const loadPage = async (nextPage: number) => {
    setIsLoading(true);
    try {
      const res = await getNoteList(nextPage, PAGE_SIZE);
      setList(res.data);
      setPage(res.pagination.page);
      setTotalPages(res.pagination.totalPages);
    } catch (error) {
      notifications.show({
        color: "red",
        title: "列表加载失败",
        message: getApiErrorMessage(error, "文章列表加载失败，请稍后重试"),
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPage(page);
  }, []);
  return (
    <>
      <Text
        ta="center"
        fw={800}
        className="group w-full border-y-2 text-7xl md:text-8xl lg:text-9xl cursor-default"
      >
        {"THE BLOG".split("").map((char, index) => (
          <span
            key={index}
            className={`inline-block ${
              char === " " ? "" : `origin-bottom group-hover:animate-typing`
            }`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </Text>

      <div className="flex flex-col gap-8 py-10">
        <Text ta="left" fw={600}>
          New Post
        </Text>
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 md:gap-x-4 lg:gap-x-8 gap-y-12 md:gap-y-6 lg:gap-y-12">
          {list.map((item) => (
            <Card
              key={item.id}
              padding={0}
              className="gap-7 min-w-64 hover:shadow-xl"
              onClick={() => handleDetail(item.id)}
            >
              <Card.Section className="h-60 overflow-hidden">
                <Image
                  src={item.coverPageUrl}
                  alt="cover image"
                  className="h-full origin-center object-cover transition-transform duration-300 hover:scale-110"
                />
              </Card.Section>
              <div className="space-y-6">
                <div className="space-y-3 flex-1 cursor-default p-2">
                  <Text size="sm" className="font-bold">
                    {`${item.author ? item.author + " · " : ""}${dateTrans(item.lastUpdate)}`}
                  </Text>
                  <div className="flex justify-between items-end">
                    <span className="text-xl font-bold truncate break-word flex-1">
                      {item.title}
                    </span>
                    <ArrowUpRight size={20} weight="bold" />
                  </div>
                  <div className="line-clamp-2 text-[var(--mantine-color-gray-6)]">
                    {item.content}
                  </div>
                </div>
                {item.tags && (
                  <div className="flex gap-2 items-center">
                    {item.tags.map((tag, index) => (
                      <Badge key={index} color="blue">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>

        <Pagination
          value={page}
          total={totalPages}
          onChange={(nextPage) => loadPage(nextPage)}
          disabled={isLoading}
          hideWithOnePage
        />
      </div>
    </>
  );
};
export default Blog;
